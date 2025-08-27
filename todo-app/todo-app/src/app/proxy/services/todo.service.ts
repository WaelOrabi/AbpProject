import type { CreateUpdateTodoDto, TodoDto } from './dtos/models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedAndSortedResultRequestDto, PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  apiName = 'Default';
  

  private readonly restService = inject(RestService);

  create = (input: CreateUpdateTodoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TodoDto>({
      method: 'POST',
      url: '/api/app/todo',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/todo/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TodoDto>({
      method: 'GET',
      url: `/api/app/todo/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: PagedAndSortedResultRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<TodoDto>>({
      method: 'GET',
      url: '/api/app/todo',
      params: { sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateTodoDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TodoDto>({
      method: 'PUT',
      url: `/api/app/todo/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

}
