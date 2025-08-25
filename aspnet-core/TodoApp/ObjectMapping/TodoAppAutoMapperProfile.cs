using AutoMapper;
using TodoApp.Entities;
using TodoApp.Services.Dtos;

namespace TodoApp.ObjectMapping;

public class TodoAppAutoMapperProfile : Profile
{
    public TodoAppAutoMapperProfile()
    {
        /* Create your AutoMapper object mappings here */
        CreateMap<Todo, TodoDto>();
        CreateMap<CreateUpdateTodoDto, Todo>();
    }
}
