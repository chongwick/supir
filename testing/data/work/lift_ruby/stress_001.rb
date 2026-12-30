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
v1 = 0
v2 = 0
while true
    return
    puts("builtin")
    v23 = nil
    v5 = (v23 < 10 rescue __js_op(:<, v23, 10))
    break unless v5
    redo
    v1 = (v1 + v2 rescue __js_op(:+, v1, v2))
    v46 = 0
    while true
        v26 = nil
        v48 = (v26 < v26 rescue __php_op(:<, v26, v26))
        break unless v48
        v43 = __foreign("strlen", "builtin")
        puts(v43)
        v51 = nil
        v46 = (6 | 2)
    end
    v7 = v1
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
v29 = nil
puts(v1, v29)
v13 = nil
v10 = (6 + v13 rescue __js_op(:+, 6, v13))
v16 = (v10 < 5 rescue __js_op(:<, v10, 5))
if v16
    v11 = nil
    v18 = (v11.respond_to?(:call) ? v11.call(2) : nil)
end
