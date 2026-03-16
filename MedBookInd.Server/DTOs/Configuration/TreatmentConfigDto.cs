namespace MedBookInd.Server.DTOs.Configuration
{
    public class TxPlansConfigDto
    {
        public Guid? Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public Guid PracticeId { get; set; }
        public Guid CategoryId { get; set; }
        public string? Description { get; set; }
        public decimal Fee { get; set; }
        public int Duration { get; set; }
        public bool Active { get; set; } = true;
    }
    public class TxAddonsConfigDto
    {
        public Guid? Id { get; set; }
        public string Name { get; set; }
        public Guid PracticeId { get; set; }
        public decimal Fee { get; set; }
        public string? Description { get; set; }
        public bool Required { get; set; }
        public bool Multiple { get; set; }
    }
    public class TxCategoryConfigDto
    {
        public Guid? Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public Guid PracticeId { get; set; }
    }
}
