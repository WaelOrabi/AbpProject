using System;
using Volo.Abp.Domain.Entities.Auditing;

namespace TodoApp.Entities;

public class Todo : AuditedAggregateRoot<Guid>
{
    public string Title { get; set; } = default!;
    public bool IsCompleted { get; set; }
    public DateTime? DueDate { get; set; }

    protected Todo() { }

    public Todo(Guid id, string title, bool isCompleted = false, DateTime? dueDate = null)
        : base(id)
    {
        Title = title;
        IsCompleted = isCompleted;
        DueDate = dueDate;
    }
}
