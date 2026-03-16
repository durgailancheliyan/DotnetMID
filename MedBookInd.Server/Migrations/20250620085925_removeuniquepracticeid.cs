using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MedBookInd.Server.Migrations
{
    /// <inheritdoc />
    public partial class removeuniquepracticeid : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_PracticeRole_PracticeId",
                schema: "PMS",
                table: "PracticeRole");

            migrationBuilder.CreateIndex(
                name: "IX_PracticeRole_PracticeId",
                schema: "PMS",
                table: "PracticeRole",
                column: "PracticeId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_PracticeRole_PracticeId",
                schema: "PMS",
                table: "PracticeRole");

            migrationBuilder.CreateIndex(
                name: "IX_PracticeRole_PracticeId",
                schema: "PMS",
                table: "PracticeRole",
                column: "PracticeId",
                unique: true);
        }
    }
}
