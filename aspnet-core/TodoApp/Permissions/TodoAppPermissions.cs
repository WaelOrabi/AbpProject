namespace TodoApp.Permissions;

public static class TodoAppPermissions
{
    public const string GroupName = "TodoApp";

    public static class Todos
    {
        public const string Default = GroupName + ".Todos";
        public const string Create = Default + ".Create";
        public const string Update = Default + ".Update";
        public const string Delete = Default + ".Delete";
    }
}

