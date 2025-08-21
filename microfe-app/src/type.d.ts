// host/src/types.d.ts
declare global {
    interface MicroAppRoute {
        path: string;
        component: React.ComponentType<any>;
        exact?: boolean;
    }
}
