using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace TodoApp.Migrations
{
    /// <inheritdoc />
    public partial class SeedTodos : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Todos",
                columns: new[] { "Id", "ConcurrencyStamp", "CreationTime", "CreatorId", "DueDate", "ExtraProperties", "IsCompleted", "LastModificationTime", "LastModifierId", "Title" },
                values: new object[,]
                {
                    { new Guid("11111111-1111-1111-1111-111111111111"), "11c5831ab5df47928ad298e4e253b78a", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), null, new DateTime(2025, 8, 25, 7, 51, 15, 93, DateTimeKind.Utc).AddTicks(4657), "{}", false, null, null, "Buy groceries" },
                    { new Guid("22222222-2222-2222-2222-222222222222"), "74cfb46e925d449c8167c513e5b3886d", new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), null, new DateTime(2025, 8, 27, 7, 51, 15, 96, DateTimeKind.Utc).AddTicks(8189), "{}", true, null, null, "Finish project" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Todos",
                keyColumn: "Id",
                keyValue: new Guid("11111111-1111-1111-1111-111111111111"));

            migrationBuilder.DeleteData(
                table: "Todos",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222222"));
        }
    }
}
