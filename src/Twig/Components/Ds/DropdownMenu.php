<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:DropdownMenu',
    template: 'ds/DropdownMenu/DropdownMenu.html.twig',
)]
final class DropdownMenu
{
    public string $label = 'Dropdown';
    public string $variant = 'primary';
    public string $size = 'medium';

    /**
     * Each item is either a link (href) or a LiveAction trigger (liveAction +
     * optional liveActionParams, e.g. for picking an option that calls back
     * into the parent Live Component). No submenus/nesting.
     *
     * @var array<array{
     *     label: string,
     *     href?: string,
     *     liveAction?: string,
     *     liveActionParams?: array<string, mixed>,
     *     active?: bool,
     * }>
     */
    public array $items = [];
}
