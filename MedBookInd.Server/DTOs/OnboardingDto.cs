using System;
using System.Collections.Generic;

namespace MedBookInd.Server.DTOs
{
    public class PracticeRequest
    {
        public string Name { get; set; }
        public string Type { get; set; }
        public string Description { get; set; }
        public string Address { get; set; }
        public string Email { get; set; }
        public string Phone { get; set; }
        public string Website { get; set; }
        public IFormFile? Logo { get; set; } // Uncomment if handling logo upload
    }

    public class LocationRequest
    {
        public Guid? Id { get; set; }
        public string Name { get; set; }
        public string Address { get; set; }
        public string City { get; set; }
        public string State { get; set; }
        public string PostalCode { get; set; }
        public string Phone { get; set; }
        public Guid PracticeId { get; set; }
    }

    public class PracticeRoleRequest
    {
        public Guid? Id { get; set; }
        public string Name { get; set; }
        public Guid PracticeId { get; set; }
        // public object permissions { get; set; } // Add if needed
    }

    public class UserRequest
    {
        public string? Id { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string Phone { get; set; }
        public Guid Role { get; set; }
        public Guid LocationId { get; set; }
        public Guid PracticeId { get; set; }
    }

    public class SubscriptionRequest
    {
        public string SubscriptionPlan { get; set; }
        public string AdminPrimaryLocationId { get; set; }
    }
}