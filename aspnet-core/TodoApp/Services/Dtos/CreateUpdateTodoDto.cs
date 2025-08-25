using System;
using System.ComponentModel.DataAnnotations;

namespace TodoApp.Services.Dtos;

public class CreateUpdateTodoDto
{
    [Required]
    [StringLength(256)]
    public string Title { get; set; } = default!;

    public bool IsCompleted { get; set; }

    public DateTime? DueDate { get; set; }
}
