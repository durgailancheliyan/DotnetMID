using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MedBookInd.Server.Migrations
{
    /// <inheritdoc />
    public partial class AddSchema : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Locations_Practices_PracticeId",
                table: "Locations");

            migrationBuilder.DropForeignKey(
                name: "FK_PracticeRoles_AspNetRoles_IdentityRoleId",
                table: "PracticeRoles");

            migrationBuilder.DropForeignKey(
                name: "FK_PracticeRoles_Practices_PracticeId",
                table: "PracticeRoles");

            migrationBuilder.DropForeignKey(
                name: "FK_RolePermission_PracticeRoles_PracticeRoleId",
                table: "RolePermission");

            migrationBuilder.DropForeignKey(
                name: "FK_Subscriptions_Practices_PracticeId",
                table: "Subscriptions");

            migrationBuilder.DropForeignKey(
                name: "FK_UserLocations_AspNetUsers_UserId",
                table: "UserLocations");

            migrationBuilder.DropForeignKey(
                name: "FK_UserLocations_Locations_LocationId",
                table: "UserLocations");

            migrationBuilder.DropForeignKey(
                name: "FK_UserPractices_AspNetUsers_UserId",
                table: "UserPractices");

            migrationBuilder.DropForeignKey(
                name: "FK_UserPractices_PracticeRoles_PracticeRoleId",
                table: "UserPractices");

            migrationBuilder.DropForeignKey(
                name: "FK_UserPractices_Practices_PracticeId",
                table: "UserPractices");

            migrationBuilder.DropForeignKey(
                name: "FK_UserRoles_AspNetUsers_UserId",
                table: "UserRoles");

            migrationBuilder.DropForeignKey(
                name: "FK_UserRoles_PracticeRoles_PracticeRoleId",
                table: "UserRoles");

            migrationBuilder.DropForeignKey(
                name: "FK_UserRoles_Practices_PracticeId",
                table: "UserRoles");

            migrationBuilder.DropPrimaryKey(
                name: "PK_UserRoles",
                table: "UserRoles");

            migrationBuilder.DropPrimaryKey(
                name: "PK_UserPractices",
                table: "UserPractices");

            migrationBuilder.DropPrimaryKey(
                name: "PK_UserLocations",
                table: "UserLocations");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Subscriptions",
                table: "Subscriptions");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Practices",
                table: "Practices");

            migrationBuilder.DropPrimaryKey(
                name: "PK_PracticeRoles",
                table: "PracticeRoles");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Locations",
                table: "Locations");

            migrationBuilder.EnsureSchema(
                name: "PMS");

            migrationBuilder.RenameTable(
                name: "AppModule",
                newName: "AppModule",
                newSchema: "PMS");

            migrationBuilder.RenameTable(
                name: "UserRoles",
                newName: "UserRole",
                newSchema: "PMS");

            migrationBuilder.RenameTable(
                name: "UserPractices",
                newName: "UserPractice",
                newSchema: "PMS");

            migrationBuilder.RenameTable(
                name: "UserLocations",
                newName: "UserLocation",
                newSchema: "PMS");

            migrationBuilder.RenameTable(
                name: "Subscriptions",
                newName: "Subscription",
                newSchema: "PMS");

            migrationBuilder.RenameTable(
                name: "Practices",
                newName: "Practice",
                newSchema: "PMS");

            migrationBuilder.RenameTable(
                name: "PracticeRoles",
                newName: "PracticeRole",
                newSchema: "PMS");

            migrationBuilder.RenameTable(
                name: "Locations",
                newName: "Location",
                newSchema: "PMS");

            migrationBuilder.RenameIndex(
                name: "IX_UserRoles_UserId",
                schema: "PMS",
                table: "UserRole",
                newName: "IX_UserRole_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_UserRoles_PracticeRoleId",
                schema: "PMS",
                table: "UserRole",
                newName: "IX_UserRole_PracticeRoleId");

            migrationBuilder.RenameIndex(
                name: "IX_UserRoles_PracticeId",
                schema: "PMS",
                table: "UserRole",
                newName: "IX_UserRole_PracticeId");

            migrationBuilder.RenameIndex(
                name: "IX_UserPractices_UserId",
                schema: "PMS",
                table: "UserPractice",
                newName: "IX_UserPractice_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_UserPractices_PracticeRoleId",
                schema: "PMS",
                table: "UserPractice",
                newName: "IX_UserPractice_PracticeRoleId");

            migrationBuilder.RenameIndex(
                name: "IX_UserPractices_PracticeId",
                schema: "PMS",
                table: "UserPractice",
                newName: "IX_UserPractice_PracticeId");

            migrationBuilder.RenameIndex(
                name: "IX_UserLocations_UserId",
                schema: "PMS",
                table: "UserLocation",
                newName: "IX_UserLocation_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_UserLocations_LocationId",
                schema: "PMS",
                table: "UserLocation",
                newName: "IX_UserLocation_LocationId");

            migrationBuilder.RenameIndex(
                name: "IX_Subscriptions_PracticeId",
                schema: "PMS",
                table: "Subscription",
                newName: "IX_Subscription_PracticeId");

            migrationBuilder.RenameIndex(
                name: "IX_PracticeRoles_PracticeId",
                schema: "PMS",
                table: "PracticeRole",
                newName: "IX_PracticeRole_PracticeId");

            migrationBuilder.RenameIndex(
                name: "IX_PracticeRoles_IdentityRoleId",
                schema: "PMS",
                table: "PracticeRole",
                newName: "IX_PracticeRole_IdentityRoleId");

            migrationBuilder.RenameIndex(
                name: "IX_Locations_PracticeId",
                schema: "PMS",
                table: "Location",
                newName: "IX_Location_PracticeId");

            migrationBuilder.AddPrimaryKey(
                name: "PK_UserRole",
                schema: "PMS",
                table: "UserRole",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_UserPractice",
                schema: "PMS",
                table: "UserPractice",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_UserLocation",
                schema: "PMS",
                table: "UserLocation",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Subscription",
                schema: "PMS",
                table: "Subscription",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Practice",
                schema: "PMS",
                table: "Practice",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_PracticeRole",
                schema: "PMS",
                table: "PracticeRole",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Location",
                schema: "PMS",
                table: "Location",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Location_Practice_PracticeId",
                schema: "PMS",
                table: "Location",
                column: "PracticeId",
                principalSchema: "PMS",
                principalTable: "Practice",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_PracticeRole_AspNetRoles_IdentityRoleId",
                schema: "PMS",
                table: "PracticeRole",
                column: "IdentityRoleId",
                principalTable: "AspNetRoles",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PracticeRole_Practice_PracticeId",
                schema: "PMS",
                table: "PracticeRole",
                column: "PracticeId",
                principalSchema: "PMS",
                principalTable: "Practice",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_RolePermission_PracticeRole_PracticeRoleId",
                table: "RolePermission",
                column: "PracticeRoleId",
                principalSchema: "PMS",
                principalTable: "PracticeRole",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Subscription_Practice_PracticeId",
                schema: "PMS",
                table: "Subscription",
                column: "PracticeId",
                principalSchema: "PMS",
                principalTable: "Practice",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserLocation_AspNetUsers_UserId",
                schema: "PMS",
                table: "UserLocation",
                column: "UserId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserLocation_Location_LocationId",
                schema: "PMS",
                table: "UserLocation",
                column: "LocationId",
                principalSchema: "PMS",
                principalTable: "Location",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserPractice_AspNetUsers_UserId",
                schema: "PMS",
                table: "UserPractice",
                column: "UserId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserPractice_PracticeRole_PracticeRoleId",
                schema: "PMS",
                table: "UserPractice",
                column: "PracticeRoleId",
                principalSchema: "PMS",
                principalTable: "PracticeRole",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_UserPractice_Practice_PracticeId",
                schema: "PMS",
                table: "UserPractice",
                column: "PracticeId",
                principalSchema: "PMS",
                principalTable: "Practice",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_UserRole_AspNetUsers_UserId",
                schema: "PMS",
                table: "UserRole",
                column: "UserId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserRole_PracticeRole_PracticeRoleId",
                schema: "PMS",
                table: "UserRole",
                column: "PracticeRoleId",
                principalSchema: "PMS",
                principalTable: "PracticeRole",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_UserRole_Practice_PracticeId",
                schema: "PMS",
                table: "UserRole",
                column: "PracticeId",
                principalSchema: "PMS",
                principalTable: "Practice",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Location_Practice_PracticeId",
                schema: "PMS",
                table: "Location");

            migrationBuilder.DropForeignKey(
                name: "FK_PracticeRole_AspNetRoles_IdentityRoleId",
                schema: "PMS",
                table: "PracticeRole");

            migrationBuilder.DropForeignKey(
                name: "FK_PracticeRole_Practice_PracticeId",
                schema: "PMS",
                table: "PracticeRole");

            migrationBuilder.DropForeignKey(
                name: "FK_RolePermission_PracticeRole_PracticeRoleId",
                table: "RolePermission");

            migrationBuilder.DropForeignKey(
                name: "FK_Subscription_Practice_PracticeId",
                schema: "PMS",
                table: "Subscription");

            migrationBuilder.DropForeignKey(
                name: "FK_UserLocation_AspNetUsers_UserId",
                schema: "PMS",
                table: "UserLocation");

            migrationBuilder.DropForeignKey(
                name: "FK_UserLocation_Location_LocationId",
                schema: "PMS",
                table: "UserLocation");

            migrationBuilder.DropForeignKey(
                name: "FK_UserPractice_AspNetUsers_UserId",
                schema: "PMS",
                table: "UserPractice");

            migrationBuilder.DropForeignKey(
                name: "FK_UserPractice_PracticeRole_PracticeRoleId",
                schema: "PMS",
                table: "UserPractice");

            migrationBuilder.DropForeignKey(
                name: "FK_UserPractice_Practice_PracticeId",
                schema: "PMS",
                table: "UserPractice");

            migrationBuilder.DropForeignKey(
                name: "FK_UserRole_AspNetUsers_UserId",
                schema: "PMS",
                table: "UserRole");

            migrationBuilder.DropForeignKey(
                name: "FK_UserRole_PracticeRole_PracticeRoleId",
                schema: "PMS",
                table: "UserRole");

            migrationBuilder.DropForeignKey(
                name: "FK_UserRole_Practice_PracticeId",
                schema: "PMS",
                table: "UserRole");

            migrationBuilder.DropPrimaryKey(
                name: "PK_UserRole",
                schema: "PMS",
                table: "UserRole");

            migrationBuilder.DropPrimaryKey(
                name: "PK_UserPractice",
                schema: "PMS",
                table: "UserPractice");

            migrationBuilder.DropPrimaryKey(
                name: "PK_UserLocation",
                schema: "PMS",
                table: "UserLocation");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Subscription",
                schema: "PMS",
                table: "Subscription");

            migrationBuilder.DropPrimaryKey(
                name: "PK_PracticeRole",
                schema: "PMS",
                table: "PracticeRole");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Practice",
                schema: "PMS",
                table: "Practice");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Location",
                schema: "PMS",
                table: "Location");

            migrationBuilder.RenameTable(
                name: "AppModule",
                schema: "PMS",
                newName: "AppModule");

            migrationBuilder.RenameTable(
                name: "UserRole",
                schema: "PMS",
                newName: "UserRoles");

            migrationBuilder.RenameTable(
                name: "UserPractice",
                schema: "PMS",
                newName: "UserPractices");

            migrationBuilder.RenameTable(
                name: "UserLocation",
                schema: "PMS",
                newName: "UserLocations");

            migrationBuilder.RenameTable(
                name: "Subscription",
                schema: "PMS",
                newName: "Subscriptions");

            migrationBuilder.RenameTable(
                name: "PracticeRole",
                schema: "PMS",
                newName: "PracticeRoles");

            migrationBuilder.RenameTable(
                name: "Practice",
                schema: "PMS",
                newName: "Practices");

            migrationBuilder.RenameTable(
                name: "Location",
                schema: "PMS",
                newName: "Locations");

            migrationBuilder.RenameIndex(
                name: "IX_UserRole_UserId",
                table: "UserRoles",
                newName: "IX_UserRoles_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_UserRole_PracticeRoleId",
                table: "UserRoles",
                newName: "IX_UserRoles_PracticeRoleId");

            migrationBuilder.RenameIndex(
                name: "IX_UserRole_PracticeId",
                table: "UserRoles",
                newName: "IX_UserRoles_PracticeId");

            migrationBuilder.RenameIndex(
                name: "IX_UserPractice_UserId",
                table: "UserPractices",
                newName: "IX_UserPractices_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_UserPractice_PracticeRoleId",
                table: "UserPractices",
                newName: "IX_UserPractices_PracticeRoleId");

            migrationBuilder.RenameIndex(
                name: "IX_UserPractice_PracticeId",
                table: "UserPractices",
                newName: "IX_UserPractices_PracticeId");

            migrationBuilder.RenameIndex(
                name: "IX_UserLocation_UserId",
                table: "UserLocations",
                newName: "IX_UserLocations_UserId");

            migrationBuilder.RenameIndex(
                name: "IX_UserLocation_LocationId",
                table: "UserLocations",
                newName: "IX_UserLocations_LocationId");

            migrationBuilder.RenameIndex(
                name: "IX_Subscription_PracticeId",
                table: "Subscriptions",
                newName: "IX_Subscriptions_PracticeId");

            migrationBuilder.RenameIndex(
                name: "IX_PracticeRole_PracticeId",
                table: "PracticeRoles",
                newName: "IX_PracticeRoles_PracticeId");

            migrationBuilder.RenameIndex(
                name: "IX_PracticeRole_IdentityRoleId",
                table: "PracticeRoles",
                newName: "IX_PracticeRoles_IdentityRoleId");

            migrationBuilder.RenameIndex(
                name: "IX_Location_PracticeId",
                table: "Locations",
                newName: "IX_Locations_PracticeId");

            migrationBuilder.AddPrimaryKey(
                name: "PK_UserRoles",
                table: "UserRoles",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_UserPractices",
                table: "UserPractices",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_UserLocations",
                table: "UserLocations",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Subscriptions",
                table: "Subscriptions",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_PracticeRoles",
                table: "PracticeRoles",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Practices",
                table: "Practices",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Locations",
                table: "Locations",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Locations_Practices_PracticeId",
                table: "Locations",
                column: "PracticeId",
                principalTable: "Practices",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_PracticeRoles_AspNetRoles_IdentityRoleId",
                table: "PracticeRoles",
                column: "IdentityRoleId",
                principalTable: "AspNetRoles",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_PracticeRoles_Practices_PracticeId",
                table: "PracticeRoles",
                column: "PracticeId",
                principalTable: "Practices",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_RolePermission_PracticeRoles_PracticeRoleId",
                table: "RolePermission",
                column: "PracticeRoleId",
                principalTable: "PracticeRoles",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Subscriptions_Practices_PracticeId",
                table: "Subscriptions",
                column: "PracticeId",
                principalTable: "Practices",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserLocations_AspNetUsers_UserId",
                table: "UserLocations",
                column: "UserId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserLocations_Locations_LocationId",
                table: "UserLocations",
                column: "LocationId",
                principalTable: "Locations",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserPractices_AspNetUsers_UserId",
                table: "UserPractices",
                column: "UserId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserPractices_PracticeRoles_PracticeRoleId",
                table: "UserPractices",
                column: "PracticeRoleId",
                principalTable: "PracticeRoles",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_UserPractices_Practices_PracticeId",
                table: "UserPractices",
                column: "PracticeId",
                principalTable: "Practices",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_UserRoles_AspNetUsers_UserId",
                table: "UserRoles",
                column: "UserId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UserRoles_PracticeRoles_PracticeRoleId",
                table: "UserRoles",
                column: "PracticeRoleId",
                principalTable: "PracticeRoles",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_UserRoles_Practices_PracticeId",
                table: "UserRoles",
                column: "PracticeId",
                principalTable: "Practices",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
