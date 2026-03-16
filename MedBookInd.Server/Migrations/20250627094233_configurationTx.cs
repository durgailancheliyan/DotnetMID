using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MedBookInd.Server.Migrations
{
    /// <inheritdoc />
    public partial class configurationTx : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_RolePermission_PracticeRole_PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission");

            migrationBuilder.DropIndex(
                name: "IX_RolePermission_PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission");

            migrationBuilder.DropColumn(
                name: "PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission");

            migrationBuilder.EnsureSchema(
                name: "Entry");

            migrationBuilder.EnsureSchema(
                name: "Config");

            migrationBuilder.CreateTable(
                name: "Patients",
                schema: "Entry",
                columns: table => new
                {
                    PatientId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    FirstName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    LastName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    MiddleName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Email = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                    PhoneNumber = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Address = table.Column<string>(type: "nvarchar(250)", maxLength: 250, nullable: false),
                    Gender = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    DateOfBirth = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ExternalPatientId = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    CreatedBy = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Patients", x => x.PatientId);
                });

            migrationBuilder.CreateTable(
                name: "TreatmentAddons",
                schema: "Config",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    PracticeId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Fee = table.Column<decimal>(type: "decimal(10,2)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Required = table.Column<bool>(type: "bit", nullable: false),
                    Multiple = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TreatmentAddons", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TreatmentAddons_Practice_PracticeId",
                        column: x => x.PracticeId,
                        principalSchema: "PMS",
                        principalTable: "Practice",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "TreatmentCategory",
                schema: "Config",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    PracticeId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TreatmentCategory", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TreatmentCategory_Practice_PracticeId",
                        column: x => x.PracticeId,
                        principalSchema: "PMS",
                        principalTable: "Practice",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Appointments",
                schema: "Entry",
                columns: table => new
                {
                    AppointmentId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    PatientId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    DoctorId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    LocationId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    AppointmentType = table.Column<int>(type: "int", nullable: false),
                    Status = table.Column<int>(type: "int", nullable: false),
                    AppointmentDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    StartDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    EndDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Reason = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Notes = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                    PracticeId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Appointments", x => x.AppointmentId);
                    table.ForeignKey(
                        name: "FK_Appointments_Location_LocationId",
                        column: x => x.LocationId,
                        principalSchema: "PMS",
                        principalTable: "Location",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Appointments_Patients_PatientId",
                        column: x => x.PatientId,
                        principalSchema: "Entry",
                        principalTable: "Patients",
                        principalColumn: "PatientId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Appointments_Practice_PracticeId",
                        column: x => x.PracticeId,
                        principalSchema: "PMS",
                        principalTable: "Practice",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Treatmentplans",
                schema: "Config",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    PracticeId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CategoryId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Fee = table.Column<decimal>(type: "decimal(10,2)", nullable: false),
                    Duration = table.Column<int>(type: "int", nullable: false),
                    Active = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Treatmentplans", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Treatmentplans_Practice_PracticeId",
                        column: x => x.PracticeId,
                        principalSchema: "PMS",
                        principalTable: "Practice",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Treatmentplans_TreatmentCategory_CategoryId",
                        column: x => x.CategoryId,
                        principalSchema: "Config",
                        principalTable: "TreatmentCategory",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "TxAddonsConfigTxPlansConfig",
                schema: "Config",
                columns: table => new
                {
                    AddonsId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    TreatmentPlansId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TxAddonsConfigTxPlansConfig", x => new { x.AddonsId, x.TreatmentPlansId });
                    table.ForeignKey(
                        name: "FK_TxAddonsConfigTxPlansConfig_TreatmentAddons_AddonsId",
                        column: x => x.AddonsId,
                        principalSchema: "Config",
                        principalTable: "TreatmentAddons",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TxAddonsConfigTxPlansConfig_Treatmentplans_TreatmentPlansId",
                        column: x => x.TreatmentPlansId,
                        principalSchema: "Config",
                        principalTable: "Treatmentplans",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Appointments_LocationId",
                schema: "Entry",
                table: "Appointments",
                column: "LocationId");

            migrationBuilder.CreateIndex(
                name: "IX_Appointments_PatientId",
                schema: "Entry",
                table: "Appointments",
                column: "PatientId");

            migrationBuilder.CreateIndex(
                name: "IX_Appointments_PracticeId",
                schema: "Entry",
                table: "Appointments",
                column: "PracticeId");

            migrationBuilder.CreateIndex(
                name: "IX_TreatmentAddons_PracticeId",
                schema: "Config",
                table: "TreatmentAddons",
                column: "PracticeId");

            migrationBuilder.CreateIndex(
                name: "IX_TreatmentCategory_PracticeId",
                schema: "Config",
                table: "TreatmentCategory",
                column: "PracticeId");

            migrationBuilder.CreateIndex(
                name: "IX_Treatmentplans_CategoryId",
                schema: "Config",
                table: "Treatmentplans",
                column: "CategoryId");

            migrationBuilder.CreateIndex(
                name: "IX_Treatmentplans_PracticeId",
                schema: "Config",
                table: "Treatmentplans",
                column: "PracticeId");

            migrationBuilder.CreateIndex(
                name: "IX_TxAddonsConfigTxPlansConfig_TreatmentPlansId",
                schema: "Config",
                table: "TxAddonsConfigTxPlansConfig",
                column: "TreatmentPlansId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Appointments",
                schema: "Entry");

            migrationBuilder.DropTable(
                name: "TxAddonsConfigTxPlansConfig",
                schema: "Config");

            migrationBuilder.DropTable(
                name: "Patients",
                schema: "Entry");

            migrationBuilder.DropTable(
                name: "TreatmentAddons",
                schema: "Config");

            migrationBuilder.DropTable(
                name: "Treatmentplans",
                schema: "Config");

            migrationBuilder.DropTable(
                name: "TreatmentCategory",
                schema: "Config");

            migrationBuilder.AddColumn<Guid>(
                name: "PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_RolePermission_PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission",
                column: "PracticeRoleId1");

            migrationBuilder.AddForeignKey(
                name: "FK_RolePermission_PracticeRole_PracticeRoleId1",
                schema: "PMS",
                table: "RolePermission",
                column: "PracticeRoleId1",
                principalSchema: "PMS",
                principalTable: "PracticeRole",
                principalColumn: "Id");
        }
    }
}
