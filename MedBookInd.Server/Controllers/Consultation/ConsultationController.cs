using MedBookInd.Server.Data;
using Microsoft.AspNetCore.Mvc;

namespace MedBookInd.Server.Controllers.Consultation
{
    [ApiController]
    [Route("api/[controller]")]
    public class ConsultationController : ControllerBase
    {
        private ApplicationDbContext _context {  get; set; }
        public ConsultationController(ApplicationDbContext dbContext) 
        {
            _context = dbContext;
        }
    }
}
