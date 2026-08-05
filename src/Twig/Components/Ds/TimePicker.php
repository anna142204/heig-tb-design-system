<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:TimePicker',
    template: 'ds/TimePicker/TimePicker.html.twig',
)]
final class TimePicker
{
    public string $state = 'primary'; // @options primary, success, danger
    public ?string $label = null;
    public ?string $labelHelpText = null;
    public ?string $helperText = null;
    public string $placeholder = '-- : --';
    public ?string $id = null;
    public ?string $name = null;
    public ?string $value = null; // format hh:mm
    public string|bool $required = false;
    public string|bool $disabled = false;
    public ?string $width = null;
}
