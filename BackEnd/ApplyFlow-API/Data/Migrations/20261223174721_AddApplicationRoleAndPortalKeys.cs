using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ApplyFlow_API.Data.Migrations;

/// <inheritdoc />
public partial class _20261223174721_AddApplicationRoleAndPortalKeys : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddForeignKey(
            name: "FK_Application_Portal_PortalId",
            table: "Application",
            column: "PortalId",
            principalTable: "Portal",
            principalColumn: "PortalId",
            onDelete: ReferentialAction.Restrict);

        migrationBuilder.AddForeignKey(
            name: "FK_Application_Roles_RoleId",
            table: "Application",
            column: "RoleId",
            principalTable: "Roles",
            principalColumn: "RoleId",
            onDelete: ReferentialAction.Restrict);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Application_Portal_PortalId",
            table: "Application");

        migrationBuilder.DropForeignKey(
            name: "FK_Application_Roles_RoleId",
            table: "Application");
    }
}
