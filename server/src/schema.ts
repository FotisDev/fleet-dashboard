export const typeDefs = `#graphql
    enum AssetType {
        EXCAVATOR
        CRANE
        LIFT
        GENERATOR
    }
    enum AssetState {
        WORKING
        IDLE
        STOPPED
        SERVICE_DUE
    }
    type Location {
        lat: Float!
        lng: Float!
    }
    type Query{
    assets: [Asset!]!
    }
`;
