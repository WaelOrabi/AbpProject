using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using TodoApp.Entities;
using TodoApp.Services.Dtos;
using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;
using Volo.Abp.Domain.Repositories;

namespace TodoApp.Services;

[AllowAnonymous]
public class TodoService : CrudAppService<
    Todo,
    TodoDto,
    Guid,
    PagedAndSortedResultRequestDto,
    CreateUpdateTodoDto>, IApplicationService
{
    public TodoService(IRepository<Todo, Guid> repository)
        : base(repository)
    {
    }
}
