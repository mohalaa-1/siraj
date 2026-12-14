import React from './react-module.js';
const current=()=>{const raw=window.location.hash.slice(1)||'/';const [pathname,search='']=raw.split('?');return {pathname,search:search?'?'+search:''}};
export const useLocation=current;
export const HashRouter=({children})=>children;
export const Route=()=>null;
export const Link=({to,children,...rest})=>React.createElement('a',{href:'#'+to,...rest},children);
export class Routes extends React.Component{constructor(p){super(p);this.state={loc:current()};this.change=()=>{this.setState({loc:current()})}}componentDidMount(){window.addEventListener('hashchange',this.change)}componentWillUnmount(){window.removeEventListener('hashchange',this.change)}render(){const loc=this.state.loc;const paths=React.Children.toArray(this.props.children);const match=paths.find(r=>r.props.path!=='*'&&new RegExp('^'+r.props.path.replace(/:[^/]+/g,'[^/]+')+'/?$').test(loc.pathname))||paths.find(r=>r.props.path==='*');return match?React.cloneElement(match.props.element,{key:loc.pathname+loc.search}):null}}
