using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ApplyFlow_API.Data.Migrations
{
    /// <inheritdoc />
    public partial class ModifyEntityandSeedData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Dashboard_Portal_PortalId",
                table: "Dashboard");

            migrationBuilder.DropForeignKey(
                name: "FK_Dashboard_Roles_RoleId",
                table: "Dashboard");

            migrationBuilder.DropPrimaryKey(
                name: "PK_Dashboard",
                table: "Dashboard");

            migrationBuilder.DropIndex(
                name: "IX_Dashboard_Id",
                table: "Dashboard");

            migrationBuilder.RenameTable(
                name: "Dashboard",
                newName: "Application");

            migrationBuilder.RenameIndex(
                name: "IX_Dashboard_RoleId",
                table: "Application",
                newName: "IX_Application_RoleId");

            migrationBuilder.RenameIndex(
                name: "IX_Dashboard_PortalId",
                table: "Application",
                newName: "IX_Application_PortalId");

            migrationBuilder.AlterColumn<string>(
                name: "Status",
                table: "Application",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(int),
                oldType: "int");

            migrationBuilder.AddColumn<string>(
                name: "SkillSet",
                table: "Application",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Application",
                table: "Application",
                column: "Id");

            migrationBuilder.UpdateData(
                table: "Portal",
                keyColumn: "PortalId",
                keyValue: 3,
                column: "PortalName",
                value: "Naukri");

            migrationBuilder.InsertData(
                table: "Portal",
                columns: new[] { "PortalId", "PortalName" },
                values: new object[,]
                {
                    { 4, "Company Website" },
                    { 5, "Referral" },
                    { 6, "Other" }
                });

            migrationBuilder.InsertData(
                table: "Roles",
                columns: new[] { "RoleId", "RoleName" },
                values: new object[,]
                {
                    { 4, "Software Architect" },
                    { 5, "Technical Lead" },
                    { 6, "Project Manager" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_Application",
                table: "Application");

            migrationBuilder.DeleteData(
                table: "Portal",
                keyColumn: "PortalId",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Portal",
                keyColumn: "PortalId",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Portal",
                keyColumn: "PortalId",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Roles",
                keyColumn: "RoleId",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Roles",
                keyColumn: "RoleId",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Roles",
                keyColumn: "RoleId",
                keyValue: 6);

            migrationBuilder.DropColumn(
                name: "SkillSet",
                table: "Application");

            migrationBuilder.RenameTable(
                name: "Application",
                newName: "Dashboard");

            migrationBuilder.RenameIndex(
                name: "IX_Application_RoleId",
                table: "Dashboard",
                newName: "IX_Dashboard_RoleId");

            migrationBuilder.RenameIndex(
                name: "IX_Application_PortalId",
                table: "Dashboard",
                newName: "IX_Dashboard_PortalId");

            migrationBuilder.AlterColumn<int>(
                name: "Status",
                table: "Dashboard",
                type: "int",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Dashboard",
                table: "Dashboard",
                column: "Id");

            migrationBuilder.UpdateData(
                table: "Portal",
                keyColumn: "PortalId",
                keyValue: 3,
                column: "PortalName",
                value: "Company Website");

            migrationBuilder.CreateIndex(
                name: "IX_Dashboard_Id",
                table: "Dashboard",
                column: "Id",
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Dashboard_Portal_PortalId",
                table: "Dashboard",
                column: "PortalId",
                principalTable: "Portal",
                principalColumn: "PortalId",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Dashboard_Roles_RoleId",
                table: "Dashboard",
                column: "RoleId",
                principalTable: "Roles",
                principalColumn: "RoleId",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
