namespace MedBookInd.Server.Models.Configurations
{
    public class TxCategoryConfig
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public Guid PracticeId { get; set; }
        public Practice Practice { get; set; } = null!;
        public ICollection<TxPlansConfig> TreatmentPlans { get; set; }
    }
}
