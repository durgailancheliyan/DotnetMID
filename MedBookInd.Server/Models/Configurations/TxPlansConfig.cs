namespace MedBookInd.Server.Models.Configurations
{
    public class TxPlansConfig
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public Guid PracticeId { get; set; }
        public Practice Practice { get; set; } = null!;
        public Guid CategoryId { get; set; }
        public TxCategoryConfig Category { get; set; }
        public string? Description { get; set; }
        public decimal Fee { get; set; }
        public int Duration { get; set; }
        public bool Active { get; set; }
        public ICollection<TxAddonsConfig> Addons { get; set; }
    }
}
