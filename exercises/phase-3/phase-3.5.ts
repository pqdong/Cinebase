// Exercise A — Migration fundamentals
// 1. Drizzle's schema.ts describes the expected database structure
// 2. A generated SQL migration describes how to change one schema version into another 
// 3. The migration history table records which migrations has been applied to a database
// 
// Modifying schema.ts doesn't automatically change the existing PostgreSQL database because it's just the file contains expected database structure.
// We need to generate and run SQL migration files to change the database.
// Exercise A — Migration fundamentals

// Exercise B — Existing database adoption
// 1. An error happen because the movies table already exists in database.
// 2. This is inapproriate because it can affects the data in the an already-created table.
// 3. I would create a new migration database and use drizzle kit to run migration on this database.
// 4. We applied a new database for migration.
// Exercise B — Existing database adoption

// Exercise C — Adding a required column
// 1. This statement is problematic for existing rows because the new column is required and the existing rows don't have that value.
// 2. First, we should allow the new column nullable and update the schema. Second, we generate the migration in the migration database. Third, we run the migration.
// 3. When all the rows have the value then we can add NOT NULL constraint.
// 4. We need to run the migration to fill value for all rows in the table.
// Exercise C — Adding a required column

// Exercise D — Migration review
// 1. No, I wouldn't.
// 2. It will lost all data at the poster_path column.
// 3. ALTER TABLE movies RENAME COLUMN poster_path TO poster_url.
// 4. Not always. We need to review carefully before roll out. For example: a typo in the name after renamed can cause an unexpected error.
// Exercise D — Migration review

// Exercise E — Rollback strategy
// 1. No, adding the column again don't recover the lost data.
// 2. No, ROLLBACK is the SQL command when excute the query, not the migration command to undo the migration.
// 3. Backup the data before drop the column.
// 4. It must be tesed to ensure the compatible for both versions.
// Exercise E — Rollback strategy

// Exercise F — Practical Drizzle migration
// 1. In schema.ts, add tagline column
// export const movies = pgTable(
//   'movies',
//   {
//     // Existing fields...

//     tagline: text('tagline'),

//     // Remaining fields...
//   },
//   // Existing constraints...
// );
// 2. Generation the migration
// pnpm --filter ./apps/api exec drizzle-kit generate --config=drizzle.lab.config.ts --name=add_movie_tagline
// 3. Apply the migration
// pnpm --filter ./apps/api exec drizzle-kit migrate --config=drizzle.lab.config.ts
// 4. Verify that tagline exists.
// SELECT id, title, tagline FROM movies;
// 5. Verify that existing rows remain intact
// Check if the tagline should initially be NULL
// 6. View the migration history.
// Exercise F — Practical Drizzle migration