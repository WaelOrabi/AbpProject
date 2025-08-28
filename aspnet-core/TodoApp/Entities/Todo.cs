using System;
using System.ComponentModel.DataAnnotations;
using Volo.Abp;
using Volo.Abp.Domain.Entities.Auditing;

namespace TodoApp.Entities;

public class Todo : AuditedAggregateRoot<Guid>
{
    [Required]
    [StringLength(256)]
    public string Title { get; private set; } = default!;
    public bool IsCompleted { get; set; }
    public DateTime? DueDate { get; set; }

    protected Todo() { }

    public Todo(Guid id, string title, bool isCompleted = false, DateTime? dueDate = null)
        : base(id)
    {
        SetTitle(title);
        IsCompleted = isCompleted;
        if (dueDate.HasValue)
        {
            EnsureDueDateNotInPast(dueDate.Value);
        }
        DueDate = dueDate;
    }

    public void SetTitle(string title)
    {
        Title = Check.NotNullOrWhiteSpace(title, nameof(title), maxLength: 256);
    }

    public void SetDueDate(DateTime? dueDate)
    {
        if (dueDate.HasValue)
        {
            EnsureDueDateNotInPast(dueDate.Value);
        }
        DueDate = dueDate;
    }

    private static void EnsureDueDateNotInPast(DateTime dueDate)
    {
        if (dueDate < DateTime.UtcNow.Date)
        {
            throw new BusinessException("Todo.DueDateInPast").WithData("DueDate", dueDate);
        }
    }
}
