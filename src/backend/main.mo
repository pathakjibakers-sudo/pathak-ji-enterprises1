import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Nat "mo:core/Nat";

import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";


actor {
  // Common Types
  type Agent = {
    id : Text;
    name : Text;
    mobile : Text;
    agentPassword : Text;
    photoUrl : Text;
    region : Text;
  };

  type AgentWithoutPassword = {
    id : Text;
    name : Text;
    mobile : Text;
    photoUrl : Text;
    region : Text;
  };

  type PartnerInquiry = {
    id : Nat;
    name : Text;
    city : Text;
    district : Text;
    phone : Text;
    investmentCapacity : Text;
    message : Text;
    submittedAt : Int;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
    phone : Text;
  };

  // Maps and State
  let agents = Map.empty<Text, Agent>();
  let partnerInquiries = Map.empty<Nat, PartnerInquiry>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Authentication
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  /// Initialize with default agents (admin only)
  public shared ({ caller }) func initializeAgents() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can initialize agents");
    };

    agents.add(
      "PJE-001",
      {
        id = "PJE-001";
        name = "Rajesh Kumar";
        mobile = "+91 9812345678";
        agentPassword = "rajesh123";
        photoUrl = "https://i.pravatar.cc/150?img=7";
        region = "Delhi";
      },
    );

    agents.add(
      "PJE-002",
      {
        id = "PJE-002";
        name = "Priya Sharma";
        mobile = "+91 9822334455";
        agentPassword = "priya987";
        photoUrl = "https://i.pravatar.cc/150?img=8";
        region = "Mumbai";
      },
    );

    agents.add(
      "PJE-003",
      {
        id = "PJE-003";
        name = "Amit Singh";
        mobile = "+91 9833445566";
        agentPassword = "amit456";
        photoUrl = "https://i.pravatar.cc/150?img=9";
        region = "Bangalore";
      },
    );

    agents.add(
      "PJE-004",
      {
        id = "PJE-004";
        name = "Sunita Patel";
        mobile = "+91 9844556677";
        agentPassword = "sunita789";
        photoUrl = "https://i.pravatar.cc/150?img=10";
        region = "Ahmedabad";
      },
    );

    agents.add(
      "PJE-005",
      {
        id = "PJE-005";
        name = "Vikram Yadav";
        mobile = "+91 9855667788";
        agentPassword = "vikram101";
        photoUrl = "https://i.pravatar.cc/150?img=11";
        region = "Lucknow";
      },
    );

    agents.add(
      "PJE-006",
      {
        id = "PJE-006";
        name = "Meera Joshi";
        mobile = "+91 9866778899";
        agentPassword = "meera202";
        photoUrl = "https://i.pravatar.cc/150?img=12";
        region = "Jaipur";
      },
    );
  };

  // User Profile Functions

  /// Get the caller's user profile
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  /// Get a specific user's profile (admin or self only)
  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  /// Save the caller's user profile
  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Agent Functions

  /// Get all agents without exposing passwords
  public query ({ caller }) func getAllAgents() : async [AgentWithoutPassword] {
    agents.values().toArray().map<Agent, AgentWithoutPassword>(
      func(agent) {
        {
          id = agent.id;
          name = agent.name;
          mobile = agent.mobile;
          photoUrl = agent.photoUrl;
          region = agent.region;
        };
      }
    );
  };

  /// Agent login - returns agent info without password if credentials are valid
  public shared ({ caller }) func agentLogin(agentId : Text, password : Text) : async ?AgentWithoutPassword {
    switch (agents.get(agentId)) {
      case (null) { null };
      case (?agent) {
        if (Text.equal(agent.agentPassword, password)) {
          ?{
            id = agent.id;
            name = agent.name;
            mobile = agent.mobile;
            photoUrl = agent.photoUrl;
            region = agent.region;
          };
        } else {
          null;
        };
      };
    };
  };

  // Partner Inquiry Functions

  /// Submit a new partner inquiry
  public shared ({ caller }) func submitPartnerInquiry(
    name : Text,
    city : Text,
    district : Text,
    phone : Text,
    investmentCapacity : Text,
    message : Text,
  ) : async Nat {
    // Generate unique ID
    let newId = partnerInquiries.size() + 1;
    let inquiry : PartnerInquiry = {
      id = newId;
      name;
      city;
      district;
      phone;
      investmentCapacity;
      message;
      submittedAt = Time.now();
    };

    partnerInquiries.add(newId, inquiry);
    newId;
  };

  /// Get all partner inquiries (admin only)
  public query ({ caller }) func getPartnerInquiries() : async [PartnerInquiry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admin can view partner inquiries");
    };
    partnerInquiries.values().toArray();
  };
};
