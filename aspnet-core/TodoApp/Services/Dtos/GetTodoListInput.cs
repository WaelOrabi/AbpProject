using Volo.Abp.Application.Dtos;
namespace TodoApp.Services.Dtos;
public class GetTodoListInput: PagedAndSortedResultRequestDto
{
    public string? Filter { get; set; }
}