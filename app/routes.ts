import { type RouteConfig, index, route } from "@react-router/dev/routes";

export const meta = () => ([
    {title: 'Resume Analyzer - Home'},
    {name: 'description', content: 'Smart feedback for your dream job!'},])


export default [index("routes/home.tsx"),
    route('/auth', "routes/auth.tsx"),
] satisfies RouteConfig;
