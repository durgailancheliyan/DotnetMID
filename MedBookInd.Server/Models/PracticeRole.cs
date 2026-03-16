using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Identity;

namespace MedBookInd.Server.Models
{
    public class PracticeRole
    {
        public Guid Id { get; set; }
        public Guid PracticeId { get; set; }
        public Practice Practice { get; set; }

        // Link to IdentityRole
        public string IdentityRoleId { get; set; }
        public IdentityRole IdentityRole { get; set; }

        public ICollection<UserPractice> UserPractices { get; set; }
        public ICollection<RolePermission> RolePermissions { get; set; }
        public ICollection<UserRole> UserRoles { get; set; }
    }
}