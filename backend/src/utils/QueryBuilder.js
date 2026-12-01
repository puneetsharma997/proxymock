
class QueryBuilder {

  constructor(mongooseQuery, queryString) {
    this.mongooseQuery = mongooseQuery;
    this.queryString = queryString;
  }

  // function to escape special regex characters
  escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // filters data based on a "search" keyword across specified fields
  search(searchableFields) {
    // extract search value from URL
    const searchTerm = this.queryString.search;

    if (searchTerm) {
      const safeSearchTerm = this.escapeRegex(searchTerm);

      // create a case-insensitive regex condition for all searchable fields
      const regexCondition = searchableFields.map(field => ({
        [field]: { $regex: safeSearchTerm, $options: "i" }
      }));

      this.mongooseQuery = this.mongooseQuery.find({ $or: regexCondition });
    }
    return this;
  }

  // filters data by exact match for any remaining query parameters
  filter() {
    const queryObj = { ...this.queryString };

    // exclude these keys from normal filter
    const excludeFields = ['search', 'page', 'limit', 'sort'];

    // delete these keys from queryObj to prevent invalid MongoDB queries
    excludeFields.forEach(item => delete queryObj[item]);

    // sanitize keys to prevent NoSQL operator injection
    const sanitizedQuery = {};
    for (const [key, value] of Object.entries(queryObj)) {
      if (!key.startsWith('$') && !key.includes('.')) {
        sanitizedQuery[key] = value;
      }
    }

    // add remaining keys to MongoDB find query
    this.mongooseQuery = this.mongooseQuery.find(sanitizedQuery);
    return this;
  }

  // sorts the data, defaulting to newest first if no sort parameter is provided
  sort() {
    // use the provided sort parameter or default to descending createdAt
    const sortBy = this.queryString.sort || "-createdAt";

    this.mongooseQuery = this.mongooseQuery.sort(sortBy);
    return this;
  }

  // calculates skip and limit values for database pagination
  paginate() {
    // extract page and limit from URL, otherwise use default page=1, limit=10
    const page = Math.max(1, parseInt(this.queryString.page, 10) || 1);
    const limit = Math.max(1, parseInt(this.queryString.limit, 10) || 10);

    // cap limit to prevent massive data loads
    const safeLimit = Math.min(limit, 100);

    // calculate how many documents to skip based on the current page
    const skip = (page - 1) * limit;

    this.mongooseQuery = this.mongooseQuery.skip(skip).limit(safeLimit);
    return this;
  }

  // executes the fully constructed MongoDB query and returns the result
  async execute() {
    return await this.mongooseQuery;
  }

  // returns total count matching CURRENT filter conditions
  // (ignores sort and pagination, only counts filtered documents)
  async count() {
    // getFilter() returns the merged filter conditions from all .find() calls
    const filteredConditions = this.mongooseQuery.getFilter();

    // countDocuments() ignores skip/limit, only applies filter
    return await this.mongooseQuery.model.countDocuments(filteredConditions);
  }
}

module.exports = QueryBuilder;