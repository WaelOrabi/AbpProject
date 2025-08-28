using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using FluentAssertions;
using Moq;
using TodoApp.Entities;
using TodoApp.Services;
using TodoApp.Services.Dtos;
using Volo.Abp.Application.Dtos;
using Volo.Abp.Domain.Repositories;
using Volo.Abp.ObjectMapping;
using Xunit;

namespace TodoApp.Tests;

public class TodoServiceTests
{
    private class TestTodoService : TodoService
    {
        public TestTodoService(IRepository<Todo, Guid> repository, IObjectMapper objectMapper)
            : base(repository)
        {
            ObjectMapper = objectMapper;
        }
    }

    [Fact]
    public async Task GetListAsync_Filters_And_Maps_Items()
    {
        // Arrange
        var todos = new List<Todo>
        {
            new Todo(Guid.NewGuid(), "Buy milk"),
            new Todo(Guid.NewGuid(), "Write unit tests"),
            new Todo(Guid.NewGuid(), "Call mom")
        };

        var repo = new Mock<IRepository<Todo, Guid>>();
        repo.Setup(r => r.GetQueryableAsync()).ReturnsAsync(todos.AsQueryable());

        var objectMapper = new Mock<IObjectMapper>();
        objectMapper
            .Setup(m => m.Map<List<Todo>, List<TodoDto>>(It.IsAny<List<Todo>>()))
            .Returns((List<Todo> src) => src.Select(x => new TodoDto
            {
                Id = x.Id,
                Title = x.Title,
                IsCompleted = x.IsCompleted,
                DueDate = x.DueDate
            }).ToList());

        var service = new TestTodoService(repo.Object, objectMapper.Object);

        // Act
        var result = await service.GetListAsync(new GetTodoListInput
        {
            Filter = "unit",
            MaxResultCount = 10,
            SkipCount = 0
        });

        // Assert
        result.Should().NotBeNull();
        result.TotalCount.Should().Be(1);
        result.Items.Should().ContainSingle();
        result.Items.First().Title.Should().Be("Write unit tests");
    }
}

