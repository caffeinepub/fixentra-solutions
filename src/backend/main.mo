import Array "mo:core/Array";
import Time "mo:core/Time";
import List "mo:core/List";

actor {
  type Enquiry = {
    name : Text;
    company : Text;
    phone : Text;
    productInterest : Text;
    message : Text;
    timestamp : Int;
  };

  let enquiries = List.empty<Enquiry>();

  public shared ({ caller }) func submitEnquiry(
    name : Text,
    company : Text,
    phone : Text,
    productInterest : Text,
    message : Text,
  ) : async () {
    let enquiry : Enquiry = {
      name;
      company;
      phone;
      productInterest;
      message;
      timestamp = Time.now();
    };
    enquiries.add(enquiry);
  };

  public query ({ caller }) func getEnquiries() : async [Enquiry] {
    enquiries.toArray();
  };
};
