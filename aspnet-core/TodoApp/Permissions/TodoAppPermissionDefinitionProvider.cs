using Microsoft.Extensions.Localization;
using TodoApp.Localization;
using Volo.Abp.Authorization.Permissions;
using Volo.Abp.Localization;

namespace TodoApp.Permissions;

public class TodoAppPermissionDefinitionProvider : PermissionDefinitionProvider
{
    public override void Define(IPermissionDefinitionContext context)
    {
        var group = context.AddGroup(TodoAppPermissions.GroupName, L("Permission:TodoApp"));

        var todos = group.AddPermission(TodoAppPermissions.Todos.Default, L("Permission:Todos"));
        todos.AddChild(TodoAppPermissions.Todos.Create, L("Permission:Todos.Create"));
        todos.AddChild(TodoAppPermissions.Todos.Update, L("Permission:Todos.Update"));
        todos.AddChild(TodoAppPermissions.Todos.Delete, L("Permission:Todos.Delete"));
    }

    private static LocalizableString L(string name)
    {
        return LocalizableString.Create<TodoAppResource>(name);
    }
}

