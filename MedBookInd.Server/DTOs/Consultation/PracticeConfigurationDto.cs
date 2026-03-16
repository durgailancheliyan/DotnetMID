using MedBookInd.Server.Models.Configurations;

namespace MedBookInd.Server.DTOs.Consultation
{
    public class ConsultationDto
    {
        public PracticeConfigurationDto PracticeConfigs { get; set; }
    }
    public class PracticeConfigurationDto
    {
        public PracticeTxConfigs PracticeTxConfigs { get; set; }
    }
    public class PracticeTxConfigs()
    {
        public TxPlansConfig TreatmentPlanConfig { get; set; }
        public TxCategoryConfig TreatmentCategoryConfig { get; set; }
        public TxAddonsConfig TreatmentAddonsConfig { get; set; }

    }
}
