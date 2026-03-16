namespace MedBookInd.Server.Models
{
    public class Subtabs
    {
        public Guid SubtabId { get; set; }
        public string SubtabName { get; set; } = string.Empty;
        public string SubtabKey { get; set; } = string.Empty;
        public int SubtabOrder { get; set; } = 0;

        public Guid TabId { get; set; }
        public Tabs Tab { get; set; }
    }
}
