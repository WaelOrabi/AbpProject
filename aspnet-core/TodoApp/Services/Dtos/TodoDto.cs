using System;
using Volo.Abp.Application.Dtos;

namespace TodoApp.Services.Dtos;

public class TodoDto : AuditedEntityDto<Guid>
{
    public string Title { get; set; } = default!;
    public bool IsCompleted { get; set; }
    public DateTime? DueDate { get; set; }
}
