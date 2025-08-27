using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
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
    GetTodoListInput,
    CreateUpdateTodoDto>, IApplicationService
{
    public TodoService(IRepository<Todo, Guid> repository)
        : base(repository)
    {
        
    }

    public override async Task<PagedResultDto<TodoDto>> GetListAsync(GetTodoListInput input)
    {
        var query = await Repository.GetQueryableAsync();

        if (!string.IsNullOrWhiteSpace(input.Filter))
        {
            query = query.Where(x => x.Title.Contains(input.Filter));
        }

        // Default sorting (fallback)
        query = query.OrderByDescending(x => x.CreationTime);

        var totalCount = await query.LongCountAsync();
        var entities = await query
            .Skip(input.SkipCount)
            .Take(input.MaxResultCount)
            .ToListAsync();

        var items = ObjectMapper.Map<System.Collections.Generic.List<Todo>, System.Collections.Generic.List<TodoDto>>(entities);
        return new PagedResultDto<TodoDto>(totalCount, items);
    }
}
