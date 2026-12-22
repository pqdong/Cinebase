// Exercise A — Docker persistence
// 1. The movies table still exist.
// 2. It removes declared named volumes, deleting db data stored in them.
// 3. Because the PostgreSQL fiels are stored in that volume rather than depending solely on the container's writable filesystem.
// Exercise A — Docker persistence

// Exercise B — Database constraints
// The unique constraint will prevents the insertion.
// No, it wouldn't. We need to define unique constraint on the tmdb_id column.
// Exercise B — Database constraints

// Exercise C — Transactions
// 1. The rating will be back to it original value.
// 2. If we use COMMIT instead, the rating will be update to 5.00.
// 3. Because they ensure related operations either commit succesfully or roll back together.
// Exercise C — Transactions

// Exercise D — Data modeling
// This design make sense because HTTP response doesn't support Date type. Before return to the client we should transform Date type to string type.
// The conversion should happen at model layer in NestJS.
// Exercise D — Data modeling

// Exercise E — Senior-level practical challenge
// 1. This query will update all record in the movies table.
// 2. UPDATE movies SET rating = 5.50 WHERE tmdb_id = 155
// 3. No, we can't. If we want roll back, we must put this query inside an transaction end with ROLLBACK.
// 4. We should use transaction with COMMIT and ROLLBACK so either successfully or roll back together.
// Exercise E — Senior-level practical challenge