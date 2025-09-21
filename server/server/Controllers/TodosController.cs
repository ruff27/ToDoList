using Microsoft.AspNetCore.Mvc;
using Server.Models;

namespace Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodosController : ControllerBase
{
    // Simple in-memory store for the test
    private static readonly List<TodoItem> Items = new()
    {
        new TodoItem { Id = 1, Title = "First task", Done = false }
    };

    // GET /api/todos
    [HttpGet]
    public ActionResult<IEnumerable<TodoItem>> GetAll() => Ok(Items);

    // GET /api/todos/{id}
    [HttpGet("{id:int}")]
    public ActionResult<TodoItem> GetById(int id)
        => Items.FirstOrDefault(x => x.Id == id) is { } item ? Ok(item) : NotFound();

    // POST /api/todos
    [HttpPost]
    public ActionResult<TodoItem> Create([FromBody] TodoItem item)
    {
        var title = item.Title?.Trim();
        if (string.IsNullOrWhiteSpace(title))
            return ValidationProblem(new ValidationProblemDetails(new Dictionary<string, string[]>
            {
                ["Title"] = new[] { "Title is required." }
            }));

        item.Title = title;
        item.Id = Items.Any() ? Items.Max(t => t.Id) + 1 : 1;
        Items.Add(item);

        return CreatedAtAction(nameof(GetById), new { id = item.Id }, item);
    }

    // PUT /api/todos/{id}
    [HttpPut("{id:int}")]
    public IActionResult Update(int id, [FromBody] TodoItem updated)
    {
        var existing = Items.FirstOrDefault(x => x.Id == id);
        if (existing is null) return NotFound();

        var title = updated.Title?.Trim();
        if (string.IsNullOrWhiteSpace(title))
            return ValidationProblem(new ValidationProblemDetails(new Dictionary<string, string[]>
            {
                ["Title"] = new[] { "Title is required." }
            }));

        existing.Title = title;
        existing.Done = updated.Done;

        return NoContent();
    }

    // DELETE /api/todos/{id}
    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var item = Items.FirstOrDefault(x => x.Id == id);
        if (item is null) return NotFound();

        Items.Remove(item);
        return NoContent();
    }
}
