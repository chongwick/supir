class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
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
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
v29 = nil
v7 = nil
v65 = nil
v9 = nil
def fact_8(*, &v10)
    v12 = nil
    v11 = (v10 <= v12 rescue __php_op(:<=, v10, v12))
    if v11
        v12 = 1
    else
        v17 = (v10 - 1 rescue __php_op(:-, v10, 1))
        v18 = fact_8(v17)
        v12 = (v10 * v18 rescue __php_op(:*, v10, v18))
    end
    return v12
end
v1 = 5
v26 = __foreign("strlen", 3)
puts(v26)
v27 = nil
if v27
    v63 = 0
    while (v65 = __php_try(:<, (v9 = 5), Float::MAX))
        return
        v29 = ->(v31 = nil, *) do
            v28 = 0
            v28 = (v28 % v7 rescue __js_op(:%, v28, v7))
            v34 = (v28 < 5 rescue __js_op(:<, v28, 5))
            if v34
                v10 = nil
                v17 = (v10 - 1 rescue __php_op(:-, v10, 1))
                v18 = fact_8(v17)
                v36 = (v29.respond_to?(:call) ? v29.call(v18) : nil)
            end
            return v65
        end
        puts(v29)
        v68 = nil
        v63 = (false && 0)
    end
end
while true
    while true
    break
    v1 = (v1 - 1 rescue __js_op(:-, v1, 1))
    break
    end
    begin
        puts(0)
        v61 = nil
        v61 += 1
        v48 = (0 < 3)
        if v48
            v51 = StandardError.new(v68)
            raise(__thrown(v51))
        end
    rescue StandardError => v75
    end
    v6 = (v1 >= 0 rescue __js_op(:>=, v1, 0))
    break unless v6
end
puts(v1)
v7 = nil
