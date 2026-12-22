<script lang="ts">
	import Accordion from './accordion.svelte';
	const { service, id } = $props();
</script>

<div class="srvc">
	<figure>
		<img src={service.image} alt={service.name} />
	</figure>

	<div class="b">
		<h2>{service.name}</h2>
		<div>
			<p>{service.description}</p>
			<!-- <Accordion> -->
			<ul>
				{#each service.services as srvc, i}
					<li class="service">
						<span>
							0{i + 1}
						</span>
						{srvc}
					</li>
				{/each}
			</ul>
			<!-- </Accordion> -->
		</div>
	</div>
</div>

<style>
	.srvc {
		/* padding-inline: 20rem; */
		display: flex;
		@media (width < 770px) {
			padding-inline: var(--p-i);
			flex-direction: column !important;
		}
	}
	.srvc:last-child {
		flex-direction: row-reverse;
	}
	h2 {
		max-width: 580rem;
		flex-shrink: 0;
		text-transform: uppercase;
		font-size: 40rem;
		line-height: 1;
		font-weight: 600;
		@media (width < 770px) {
			margin-top: 24rem;
			font-size: 24rem;
		}
	}
	p {
		max-width: 560rem;
		margin-top: 56rem;
		font-size: 20rem;
		line-height: 1.2;
		@media (width < 770px) {
			font-size: 16rem;
			margin-top: 40rem;
		}
	}
	.b {
		width: 100%;
		padding-left: 90rem;
		padding-top: 90rem;
		@media (width < 770px) {
			padding: 0;
		}
	}
	figure {
		max-width: 680rem;
		flex-shrink: 0;
		aspect-ratio: 5/5.5;
		@media (width < 770px) {
			width: unset;
		}
	}
	ul {
		margin-top: 80rem;
		padding-left: 48rem;
		display: flex;
		flex-direction: column;
		gap: 8rem;
		@media (width < 770px) {
			margin-top: 40rem;
			padding-left: unset;
		}
	}
	li {
		font-size: 16rem;
		line-height: 1.2;
		text-transform: capitalize;
		display: flex;
		gap: 8rem;
		@media (width < 770px) {
			font-size: 14rem;
		}
	}
	li span {
		display: block;
		width: 26rem;
		font-weight: 600;
	}
</style>
