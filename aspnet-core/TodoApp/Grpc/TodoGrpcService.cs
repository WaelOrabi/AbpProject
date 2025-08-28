using System;
using System.Linq;
using System.Threading.Tasks;
using Google.Protobuf.WellKnownTypes;
using Grpc.Core;
using Microsoft.AspNetCore.Authorization;
using Microsoft.Extensions.Logging;
using TodoApp.Services;
using TodoApp.Services.Dtos;
using Volo.Abp.Application.Dtos;

namespace TodoApp.Grpc;

[Authorize]
public class TodoGrpcService : todoapp.TodoGrpc.TodoGrpcBase
{
    private readonly TodoService _todoService;
    private readonly ILogger<TodoGrpcService> _logger;

    public TodoGrpcService(TodoService todoService, ILogger<TodoGrpcService> logger)
    {
        _todoService = todoService;
        _logger = logger;
    }

    public override async Task<todoapp.TodoReply> GetTodo(todoapp.GetTodoRequest request, ServerCallContext context)
    {
        var id = Guid.Parse(request.Id);
        var dto = await _todoService.GetAsync(id);
        return MapToReply(dto);
    }

    public override async Task<todoapp.ListTodosReply> ListTodos(todoapp.ListTodosRequest request, ServerCallContext context)
    {
        var input = new GetTodoListInput
        {
            Filter = request.Filter,
            SkipCount = request.Skip,
            MaxResultCount = request.Take == 0 ? LimitedResultRequestDto.DefaultMaxResultCount : request.Take
        };
        var page = await _todoService.GetListAsync(input);
        var reply = new todoapp.ListTodosReply { Total = page.TotalCount };
        reply.Items.AddRange(page.Items.Select(MapToReply));
        return reply;
    }

    public override async Task<todoapp.TodoReply> CreateTodo(todoapp.CreateTodoRequest request, ServerCallContext context)
    {
        var dto = await _todoService.CreateAsync(new CreateUpdateTodoDto
        {
            Title = request.Title,
            IsCompleted = request.IsCompleted,
            DueDate = request.DueDate?.ToDateTime()
        });
        return MapToReply(dto);
    }

    public override async Task<todoapp.TodoReply> UpdateTodo(todoapp.UpdateTodoRequest request, ServerCallContext context)
    {
        var dto = await _todoService.UpdateAsync(Guid.Parse(request.Id), new CreateUpdateTodoDto
        {
            Title = request.Title,
            IsCompleted = request.IsCompleted,
            DueDate = request.DueDate?.ToDateTime()
        });
        return MapToReply(dto);
    }

    public override async Task<todoapp.DeleteTodoReply> DeleteTodo(todoapp.DeleteTodoRequest request, ServerCallContext context)
    {
        await _todoService.DeleteAsync(Guid.Parse(request.Id));
        return new todoapp.DeleteTodoReply { Success = true };
    }

    private static todoapp.TodoReply MapToReply(TodoDto dto)
    {
        var reply = new todoapp.TodoReply
        {
            Id = dto.Id.ToString(),
            Title = dto.Title,
            IsCompleted = dto.IsCompleted,
            CreatedAt = dto.CreationTime.ToString("O")
        };
        if (dto.DueDate.HasValue)
        {
            reply.DueDate = Timestamp.FromDateTime(DateTime.SpecifyKind(dto.DueDate.Value, DateTimeKind.Utc));
        }
        return reply;
    }
}

