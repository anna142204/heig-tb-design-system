<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Checkbox',
    template: 'ds/Checkbox/Checkbox.html.twig',
)]
final class Checkbox
{
    public string $type = 'checkbox';
    public ?string $label = null;
    public ?string $helpText = null;
    public ?string $id = null;
    public ?string $name = null;
    public ?string $value = null;
    public string|bool $checked = false;
    public string|bool $disabled = false;
    public string|bool $required = false;
}
