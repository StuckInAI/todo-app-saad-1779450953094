import { useTodos } from '@/hooks/useTodos';
import AddTodoForm from '@/components/AddTodoForm';
import TodoList from '@/components/TodoList';
import FilterBar from '@/components/FilterBar';
import StatsBar from '@/components/StatsBar';
import SearchBar from '@/components/SearchBar';

export default function TodoPage() {
  const todoHook = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-600 tracking-tight mb-1">
            ✅ My Todos
          </h1>
          <p className="text-slate-500 text-sm">Stay organised, get things done.</p>
        </div>

        {/* Stats */}
        <StatsBar
          activeCount={todoHook.activeCount}
          completedCount={todoHook.completedCount}
          totalCount={todoHook.allTodos.length}
        />

        {/* Add form */}
        <AddTodoForm onAdd={todoHook.addTodo} />

        {/* Search */}
        <SearchBar
          value={todoHook.searchQuery}
          onChange={todoHook.setSearchQuery}
        />

        {/* Filters */}
        <FilterBar
          filter={todoHook.filter}
          setFilter={todoHook.setFilter}
          categoryFilter={todoHook.categoryFilter}
          setCategoryFilter={todoHook.setCategoryFilter}
          categories={todoHook.categories}
          completedCount={todoHook.completedCount}
          onClearCompleted={todoHook.clearCompleted}
        />

        {/* Todo list */}
        <TodoList
          todos={todoHook.todos}
          onToggle={todoHook.toggleTodo}
          onDelete={todoHook.deleteTodo}
          onEdit={todoHook.editTodo}
        />
      </div>
    </div>
  );
}
