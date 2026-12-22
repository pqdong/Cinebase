// Exercise A — Database identities
// 1. We need a unique constraint on tmdb_id because it can prevents duplicate record when we insert a new movie from TMDB.
// 2. The advantage are:
// - With our internal primary key id we can add relationships to other tables in DB, flexibility to support manual created movies.
// - We can replace TMDB by other providers without efficient affects to our DB.
// 3. When we are committed to TMDB and we don't want to add manual created movies.
// Exercise A — Database identities

// Exercise B — PostgreSQL data types
// releaseDate: DATE. It's a calendar date
// lastSyncedAt: TIMESTAMPZ. It's auto generated field after synced from TMDB
// overview: TEXT. It's a long length text
// rating: NUMERIC(4,2). It's a fixed precision number
// isPublished: BOOLEAN. It's a application flag
// Using TIMESTAMPZ for movies release dates can cause unneccesary complications because TIMESTAMPZ contains date, time, timezone. A release date is just a release date, we won't care about time and timezone.
// Exercise B — PostgreSQL data types

// Exercise C — Database constraints
// -- Query 1: succeed
// -- Query 2: fail. The tmdb_id is already exists
// -- Query 3: fail. The title is only space and empty after trimmed
// -- Query 4: fail. The rating exceeds maximum constraint
// -- Query 5: succeed
// Exercise C — Database constraints

// Exercise D — Indexing
// 1. Query 1 is already benefits from an automatically created index.
// 2. Because the title column is TEXT type and to search operation is ILIKE so it's hard and not be useful.
// 3. release_date.
// 4. We only should create an index based on the access pattern because indexing costs disk storage and making changes on an indexed column is complicated.
// Exercise D — Indexing

// Exercise E — Senior-level schema challenge
// I wouldn't approve this design. The data layer need it's own constraint and validations to secure data integrity. The approriate type sematics make querying is reliable and guarantee the expected outputs.
// Application-level validation isn't a complete replacement for db constraints because we don't always insert/update... db via the application, sometimes we might use scripts, db tools to do that.
// Exercise E — Senior-level schema challenge