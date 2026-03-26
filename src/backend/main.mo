import Text "mo:core/Text";
import Order "mo:core/Order";
import Array "mo:core/Array";

actor {
  type Project = {
    id : Nat;
    title : Text;
    location : Text;
    year : Nat;
    category : Text;
  };

  module Project {
    public func compare(p1 : Project, p2 : Project) : Order.Order {
      switch (Text.compare(p1.category, p2.category)) {
        case (#equal) { Nat.compare(p1.year, p2.year) };
        case (order) { order };
      };
    };
  };

  type Service = {
    name : Text;
    description : Text;
  };

  let projects : [Project] = [
    {
      id = 1;
      title = "Villa Luna";
      location = "Amalfi Coast";
      year = 2024;
      category = "Residential";
    },
    {
      id = 2;
      title = "Aspen Haven";
      location = "Colorado";
      year = 2023;
      category = "Residential";
    },
    {
      id = 3;
      title = "Mayfair Residence";
      location = "London";
      year = 2024;
      category = "Commercial";
    },
    {
      id = 4;
      title = "The Nordic Retreat";
      location = "Oslo";
      year = 2023;
      category = "Hospitality";
    },
    {
      id = 5;
      title = "Côte d'Azur Villa";
      location = "France";
      year = 2024;
      category = "Residential";
    },
  ];

  let services : [Service] = [
    { name = "Bespoke Interiors"; description = "Tailored interior design solutions." },
    { name = "Furniture Design"; description = "Custom furniture for unique spaces." },
    { name = "Renovation & Restoration"; description = "Modernizing and restoring spaces." },
    { name = "Spatial Consulting"; description = "Optimizing layouts for various needs." },
    { name = "Art Curation"; description = "Curation of art collections." },
  ];

  public query ({ caller }) func getAllProjects() : async [Project] {
    projects.sort();
  };

  public query ({ caller }) func getAllServices() : async [Service] {
    services;
  };
};
