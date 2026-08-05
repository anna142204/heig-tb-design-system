<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:ToggleSwitch',
    template: 'ds/ToggleSwitch/ToggleSwitch.html.twig',
)]
final class ToggleSwitch
{
    public string $size = 'base'; // @options base, lg
    public ?string $label = null;
    public ?string $name = null;
    public ?string $value = null;
    public string|bool $checked = false;
    public string|bool $disabled = false;
    public string|bool $required = false;
    public ?string $id = null;
}
