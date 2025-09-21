using System.ComponentModel.DataAnnotations;

namespace Server.Models;
public class TodoItem
{
    public int Id { get; set; }

    [Required, StringLength(100)]
    public string Title { get; set; } = "";
    public bool Done { get; set; }
}
