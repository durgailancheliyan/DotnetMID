namespace MedBookInd.Server.Models.Configurations
{
    public class TxAddonsConfig
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public Guid PracticeId { get; set; }
        public Practice Practice { get; set; } = null!;
        public decimal Fee { get; set; }
        public string? Description { get; set; }
        public bool Required { get; set; }
        public bool Multiple { get; set; }
        public ICollection<TxPlansConfig> TreatmentPlans { get; set; }
    }
}
