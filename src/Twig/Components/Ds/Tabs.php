<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Tabs',
    template: 'ds/Tabs/Tabs.html.twig',
)]
final class Tabs
{
    /**
     * @var array<array{key: string, label: string, icon?: string}>
     */
    public array $items = [];
    public ?string $active = null;
    public ?string $ariaLabel = null;
    public ?string $uid = null;
}
