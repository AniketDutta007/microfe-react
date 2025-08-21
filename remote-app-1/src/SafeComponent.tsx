import React from "react";

interface SafeComponentProps {
	children: React.ReactNode;
}

interface SafeComponentState {
	error: Error | null;
}

export default class SafeComponent extends React.Component<
	SafeComponentProps,
	SafeComponentState
> {
	constructor(props: SafeComponentProps) {
		super(props);
		this.state = { error: null };
	}

	static getDerivedStateFromError(error: Error): SafeComponentState {
		return { error };
	}

	componentDidCatch(error: Error, info: React.ErrorInfo): void {
		console.error("Error caught in SafeComponent:", error, info);
	}

	render(): React.ReactNode {
		if (this.state.error) {
			return <div>Error occurred: {this.state.error.message}</div>;
		}
		return this.props.children;
	}
}
