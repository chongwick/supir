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
v1 = "world"
puts(3)
v7 = ->(*) do
    v5 = 0
    return v5
end
v32 = __foreign("strlen", "builtin")
v16 = nil
v23 = (v16 - 1 rescue __php_op(:-, v16, 1))
v34 = (v23 + v32 rescue __js_op(:+, v23, v32))
v40 = (5 < v34 rescue __js_op(:<, 5, v34))
if v40
    v37 = nil
    v42 = (v1.respond_to?(:call) ? v1.call(v37) : nil)
    if 6
        v18 = 1
    end
end
def fact_14(v16 = 5, *)
    v18 = nil
    return v18
end
v24 = fact_14(v23)
v18 = (v16 * v24 rescue __php_op(:*, v16, v24))
v35 = ->(v37 = nil, *) do
    v34 = (v23 + v32 rescue __js_op(:+, v23, v32))
    return v34
    Object.define_method(:f_6) do |*|
        v5 = true
        v10 = v7.call()
        return v10
    end
end
