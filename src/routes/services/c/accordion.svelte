<script lang="ts">
	let { children } = $props();

	let open = $state(false);
	let contentHeight = $state(0);
</script>

<div class="acc" class:active={open}>
	<div class="acc_b_" style="height: {open ? contentHeight : 0}px">
		<div class="acc_b" bind:offsetHeight={contentHeight}>
			{@render children()}
		</div>
	</div>

	<button type="button" aria-expanded={open} onclick={() => (open = !open)}>
		{open ? 'view less' : 'view more'}
	</button>
</div>

<!-- <div class="acc" class:active={open}>
	<button type="button" onclick={toggle}>
		{open ? 'view more' : 'view less'}
	</button>
	<div class="acc_b_" style="height: {contentHeight + 'px'}; ">
		<div class="acc_b" bind:this={contentEl}>
			{@render children()}
		</div>
	</div>
</div> -->

<style>
	.acc {
		margin-top: 16rem;
	}
	button {
		/* width: 100%; */
		font-size: 14rem;
		text-transform: uppercase;
		text-decoration: underline;
	}
	.acc_b_ {
		height: 0;
		overflow: hidden;
		transition: height 0.2s ease-out;
	}
	.acc_b {
		padding-top: 24rem;
		padding-bottom: 40rem;
	}
</style>
