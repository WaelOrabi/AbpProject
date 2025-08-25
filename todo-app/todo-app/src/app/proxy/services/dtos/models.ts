import type { AuditedEntityDto } from '@abp/ng.core';

export interface CreateUpdateTodoDto {
  title: string;
  isCompleted: boolean;
  dueDate?: string;
}

export interface TodoDto extends AuditedEntityDto<string> {
  title?: string;
  isCompleted: boolean;
  dueDate?: string;
}
