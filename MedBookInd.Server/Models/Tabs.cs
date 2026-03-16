namespace MedBookInd.Server.Models
{
    public class Tabs
    {
        public Guid TabId { get; set; }
        public string TabName { get; set; } = string.Empty;
        public string TabKey { get; set; } = string.Empty;
        public int TabOrder { get; set; } = 0;

        public ICollection<Subtabs> Subtabs { get; set; } = new List<Subtabs>();
    }
}
