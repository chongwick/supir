SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
v42 = nil
v2 = 0
while true
    v42 = ->(v44 = nil, *) do
        v41 = 0
        v41 = (v41 + v44 rescue __js_op(:+, v41, v44))
        v47 = (v41 < 5 rescue __js_op(:<, v41, 5))
        if v47
            v49 = (v42.respond_to?(:call) ? v42.call(2) : nil)
        end
        return v41
    end
    break
    v8 = 1
    v41 = 0
    v10 = (v8 > v41 rescue __php_op(:>, v8, v41))
    v25 = ("builtin" * v10 rescue __php_op(:*, "builtin", v10))
    return
    v39 = __foreign("strlen", (-0.0))
    puts(v39)
    v40 = nil
    v4 = (v2 < v40 rescue __php_op(:<, v2, v40))
    break unless v4
    break
    puts(v2)
    v2 = (v2 + (-0.0) rescue __php_op(:+, v2, (-0.0)))
end
v8 = 4
