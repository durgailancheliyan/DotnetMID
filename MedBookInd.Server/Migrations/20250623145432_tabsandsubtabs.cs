using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MedBookInd.Server.Migrations
{
    /// <inheritdoc />
    public partial class tabsandsubtabs : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_RolePermission_AppPermission_AppPermissionId",
                table: "RolePermission");

            migrationBuilder.DropTable(
                name: "AppPermission");

            migrationBuilder.DropTable(
                name: "AppModule",
                schema: "PMS");

            migrationBuilder.DropColumn(
                name: "IsAllowed",
                table: "RolePermission");

            migrationBuilder.RenameTable(
                name: "RolePermission",
                newName: "RolePermission",
                newSchema: "PMS");

            migrationBuilder.RenameColumn(
                name: "AppPermissionId",
                schema: "PMS",
                table: "RolePermission",
                newName: "SubtabId");

            migrationBuilder.RenameIndex(
                name: "IX_RolePermission_AppPermissionId",
                schema: "PMS",
                table: "RolePermission",
                newName: "IX_RolePermission_SubtabId");

            migrationBuilder.AddColumn<bool>(
                name: "CanDelete",
                schema: "PMS",
                table: "RolePermission",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<bool>(
                name: "CanEdit",
                schema: "PMS",
                table: "RolePermission",
                type: "bit",
                nullable: false,
                defaultValue: true);

            migrationBuilder.AddColumn<bool>(
                name: "CanView",
                schema: "PMS",
                table: "RolePermission",
                type: "bit",
                nullable: false,
                defaultValue: true);

            migrationBuilder.AddColumn<Guid>(
                name: "PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "Tabs",
                schema: "PMS",
                columns: table => new
                {
                    TabId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    TabName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    TabKey = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    TabOrder = table.Column<int>(type: "int", nullable: false, defaultValue: 0)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tabs", x => x.TabId);
                });

            migrationBuilder.CreateTable(
                name: "Subtabsermission",
                schema: "PMS",
                columns: table => new
                {
                    SubtabId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    SubtabName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    SubtabKey = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    SubtabOrder = table.Column<int>(type: "int", nullable: false, defaultValue: 0),
                    TabId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Subtabsermission", x => x.SubtabId);
                    table.ForeignKey(
                        name: "FK_Subtabsermission_Tabs_TabId",
                        column: x => x.TabId,
                        principalSchema: "PMS",
                        principalTable: "Tabs",
                        principalColumn: "TabId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_RolePermission_PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission",
                column: "PracticeRoleId1");

            migrationBuilder.CreateIndex(
                name: "IX_Subtabsermission_TabId",
                schema: "PMS",
                table: "Subtabsermission",
                column: "TabId");

            migrationBuilder.AddForeignKey(
                name: "FK_RolePermission_PracticeRole_PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission",
                column: "PracticeRoleId1",
                principalSchema: "PMS",
                principalTable: "PracticeRole",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_RolePermission_Subtabsermission_SubtabId",
                schema: "PMS",
                table: "RolePermission",
                column: "SubtabId",
                principalSchema: "PMS",
                principalTable: "Subtabsermission",
                principalColumn: "SubtabId",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_RolePermission_PracticeRole_PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission");

            migrationBuilder.DropForeignKey(
                name: "FK_RolePermission_Subtabsermission_SubtabId",
                schema: "PMS",
                table: "RolePermission");

            migrationBuilder.DropTable(
                name: "Subtabsermission",
                schema: "PMS");

            migrationBuilder.DropTable(
                name: "Tabs",
                schema: "PMS");

            migrationBuilder.DropIndex(
                name: "IX_RolePermission_PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission");

            migrationBuilder.DropColumn(
                name: "CanDelete",
                schema: "PMS",
                table: "RolePermission");

            migrationBuilder.DropColumn(
                name: "CanEdit",
                schema: "PMS",
                table: "RolePermission");

            migrationBuilder.DropColumn(
                name: "CanView",
                schema: "PMS",
                table: "RolePermission");

            migrationBuilder.DropColumn(
                name: "PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission");

            migrationBuilder.RenameTable(
                name: "RolePermission",
                schema: "PMS",
                newName: "RolePermission");

            migrationBuilder.RenameColumn(
                name: "SubtabId",
                table: "RolePermission",
                newName: "AppPermissionId");

            migrationBuilder.RenameIndex(
                name: "IX_RolePermission_SubtabId",
                table: "RolePermission",
                newName: "IX_RolePermission_AppPermissionId");

            migrationBuilder.AddColumn<bool>(
                name: "IsAllowed",
                table: "RolePermission",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.CreateTable(
                name: "AppModule",
                schema: "PMS",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AppModule", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "AppPermission",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    AppModuleId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AppPermission", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AppPermission_AppModule_AppModuleId",
                        column: x => x.AppModuleId,
                        principalSchema: "PMS",
                        principalTable: "AppModule",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_AppPermission_AppModuleId",
                table: "AppPermission",
                column: "AppModuleId");

            migrationBuilder.AddForeignKey(
                name: "FK_RolePermission_AppPermission_AppPermissionId",
                table: "RolePermission",
                column: "AppPermissionId",
                principalTable: "AppPermission",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
