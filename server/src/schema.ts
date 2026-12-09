export const typeDefs = `#graphql
    enum AssetType {
        EXCAVATOR
        CRANE
        LIFT
        GENERATOR
        BULLDOZER
        DUMP_TRUCK
    }
    enum AssetState {
        WORKING
        IDLE
        STOPPED
        SERVICE_DUE
        MAINTENANCE
    }
    type Location {
        lat: Float!
        lng: Float!
    }
    type Site {
        id: ID!
        name: String!
        city: String!
        assets:[Asset!]!
    }
    type Asset {
        id: ID!
        name: String!
        type: AssetType!
        state: AssetState!
        operatingHours: Float!
        utilization: Float!
        location: Location!
        serialNumber: String
        site: Site!
    }
    type Query {
        assets(state: AssetState, type: AssetType): [Asset!]!
        asset(id: ID!): Asset
        sites:[Site!]!
    }
    type Mutation {
        markServiced(id: ID!): Asset
    }
`;
