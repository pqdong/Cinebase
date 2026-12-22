ALTER TABLE "genres" DROP CONSTRAINT "genres_name_unique";--> statement-breakpoint
ALTER TABLE "genres" ADD COLUMN "tmdb_id" integer;--> statement-breakpoint
ALTER TABLE "genres" ADD CONSTRAINT "genres_tmdb_id_unique" UNIQUE("tmdb_id");--> statement-breakpoint
ALTER TABLE "genres" ADD CONSTRAINT "genres_tmdb_id_positive" CHECK ("genres"."tmdb_id" > 0);