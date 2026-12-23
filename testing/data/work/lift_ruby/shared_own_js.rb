SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
SEQ_EVALUATORS = %w[class_eval class_exec eval instance_eval instance_exec module_eval module_exec].freeze
SEQ_PUBLIC = %w[
    class dup equal? freeze frozen? inspect instance_variable_defined? instance_variables is_a? itself methods
    nil? object_id respond_to? tap to_s
].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
SEQ_METHOD = Kernel.instance_method(:method)
SEQ_ALIASES = {
    "getMessage" => "message", "toString" => "to_s", "__toString" => "to_s", "forEach" => "each",
    "indexOf" => "index", "lastIndexOf" => "rindex", "toUpperCase" => "upcase", "toLowerCase" => "downcase",
    "charAt" => "slice", "charCodeAt" => "getbyte", "includes" => "include?", "has" => "include?",
    "hasOwnProperty" => "key?", "some" => "any?", "every" => "all?", "findIndex" => "index",
    "trim" => "strip", "test" => "match?", "exec" => "match", "startsWith" => "start_with?",
    "endsWith" => "end_with?", "substring" => "slice", "replaceAll" => "gsub", "add" => "push",
    "get" => "fetch", "set" => "store", "toFixed" => "round", "valueOf" => "itself", "flatMap" => "flat_map",
    "__invoke" => "call", "ceil" => "ceil", "random" => "rand"
}.freeze
SEQ_BLOCK_METHODS = %w[each any? all? index rindex flat_map map filter find reduce sort select sort_by].freeze
def __const(name)
    path = name.to_s.delete_prefix("\\").gsub("\\", "::")
    path.split("::").any? { |part| SEQ_DENIED.include?(part) } ? nil : Object.const_get(path)
rescue NameError, LoadError
    nil
end
def __reach(object, name)
    return nil if SEQ_EVALUATORS.include?(name) || !object.respond_to?(name)
    found = SEQ_METHOD.bind_call(object, name)
    return found if SEQ_PUBLIC.include?(name)
    return nil if [Kernel, BasicObject, Object].include?(found.owner)
    Kernel.method_defined?(name) && !__own?(found.source_location) ? nil : found
rescue TypeError, NameError
    nil
end
def __own?(place)
    !place.nil? && (place[0] == __FILE__ || place[0].start_with?("(eval"))
end
def __apply(found, args, named, block)
    if found.arity >= 0 && args.size != found.arity && named.empty?
        args = args.first(found.arity) + [nil] * [found.arity - args.size, 0].max
    end
    if block || __own?(found.source_location) || found.name == :new || Proc === found.receiver || Method === found.receiver
        return found.call(*args, **named, &block)
    end
    begin
        found.call(*args, **named)
    rescue *SEQ_TOLERATED
        return nil if args.empty? || !args.last.nil?
        args = args.reverse.drop_while(&:nil?).reverse
        retry
    end
end
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop(object, name)
    case object
    when nil then return nil
    when Hash
        return object[name] if object.key?(name)
        return object[name.to_sym] if String === name && object.key?(name.to_sym)
    when Array
        return object[name] if Integer === name
        return object[name.to_i] if String === name && name.match?(/\A[0-9]{1,9}\z/)
    when Module
        return __const("#{object}::#{name}") if String === name && name.match?(/\A[A-Z]\w*\z/) && object.const_defined?(name)
    end
    ivar = :"@#{__clean(name)}"
    return object.instance_variable_get(ivar) if object.instance_variable_defined?(ivar)
    found = __reach(object, name.to_s)
    return found if found.nil?
    found.arity.between?(-1, 0) ? __apply(found, [], {}, nil) : found
end
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
def __foreign_send(object, name, *args, **named, &block)
    found = __reach(object, name)
    if found.nil? && SEQ_ALIASES.key?(name)
        name = SEQ_ALIASES[name]
        found = __reach(object, name)
    end
    if block.nil? && (Proc === args.last || Method === args.last) && SEQ_BLOCK_METHODS.include?(name)
        block = args.pop.to_proc
    end
    return __apply(found, args, named, block) if found
    return __foreign_send(args[0], name, *args.drop(1)) if Math == object && Numeric === args[0]
    __invoke(__prop(object, name), *args, **named, &block)
end
class Holder_1
    def initialize(*)
    end
    def Array(*)
        return "Array"
    end
    def Complex(*)
        return "Complex"
    end
    def Float(*)
        return "Float"
    end
    def Hash(*)
        return "Hash"
    end
    def Integer(*)
        return "Integer"
    end
    def Rational(*)
        return "Rational"
    end
    def String(*)
        return "String"
    end
    def abort(*)
        return "abort"
    end
    def at_exit(*)
        return "at_exit"
    end
    def autoload(*)
        return "autoload"
    end
    def autoload_relative(*)
        return "autoload_relative"
    end
    def binding(*)
        return "binding"
    end
    def caller(*)
        return "caller"
    end
    def caller_locations(*)
        return "caller_locations"
    end
    def catch(*)
        return "catch"
    end
    def clone(*)
        return "clone"
    end
    def define_singleton_method(*)
        return "define_singleton_method"
    end
    def display(*)
        return "display"
    end
    def enum_for(*)
        return "enum_for"
    end
    def eval(*)
        return "eval"
    end
    def exec(*)
        return "exec"
    end
    def exit(*)
        return "exit"
    end
    def extend(*)
        return "extend"
    end
    def fail(*)
        return "fail"
    end
    def fork(*)
        return "fork"
    end
    def format(*)
        return "format"
    end
    def gem(*)
        return "gem"
    end
    def gets(*)
        return "gets"
    end
    def global_variables(*)
        return "global_variables"
    end
    def hash(*)
        return "hash"
    end
    def instance_eval(*)
        return "instance_eval"
    end
    def instance_exec(*)
        return "instance_exec"
    end
    def instance_variable_get(*)
        return "instance_variable_get"
    end
    def instance_variable_set(*)
        return "instance_variable_set"
    end
    def lambda(*)
        return "lambda"
    end
    def load(*)
        return "load"
    end
    def local_variables(*)
        return "local_variables"
    end
    def loop(*)
        return "loop"
    end
    def method(*)
        return "method"
    end
    def open(*)
        return "open"
    end
    def p(*)
        return "p"
    end
    def pp(*)
        return "pp"
    end
    def print(*)
        return "print"
    end
    def printf(*)
        return "printf"
    end
    def private_methods(*)
        return "private_methods"
    end
    def proc(*)
        return "proc"
    end
    def protected_methods(*)
        return "protected_methods"
    end
    def public_method(*)
        return "public_method"
    end
    def public_methods(*)
        return "public_methods"
    end
    def public_send(*)
        return "public_send"
    end
    def putc(*)
        return "putc"
    end
    def puts(*)
        return "puts"
    end
    def raise(*)
        return "raise"
    end
    def rand(*)
        return "rand"
    end
    def readline(*)
        return "readline"
    end
    def readlines(*)
        return "readlines"
    end
    def remove_instance_variable(*)
        return "remove_instance_variable"
    end
    def require(*)
        return "require"
    end
    def require_relative(*)
        return "require_relative"
    end
    def select(*)
        return "select"
    end
    def send(*)
        return "send"
    end
    def set_trace_func(*)
        return "set_trace_func"
    end
    def singleton_class(*)
        return "singleton_class"
    end
    def singleton_method(*)
        return "singleton_method"
    end
    def singleton_methods(*)
        return "singleton_methods"
    end
    def sleep(*)
        return "sleep"
    end
    def spawn(*)
        return "spawn"
    end
    def sprintf(*)
        return "sprintf"
    end
    def srand(*)
        return "srand"
    end
    def syscall(*)
        return "syscall"
    end
    def system(*)
        return "system"
    end
    def test(*)
        return "test"
    end
    def then(*)
        return "then"
    end
    def throw(*)
        return "throw"
    end
    def to_enum(*)
        return "to_enum"
    end
    def trace_var(*)
        return "trace_var"
    end
    def trap(*)
        return "trap"
    end
    def untrace_var(*)
        return "untrace_var"
    end
    def warn(*)
        return "warn"
    end
    def yield_self(*)
        return "yield_self"
    end
end
v242 = Holder_1.new()
v243 = __foreign_send(v242, "method")
Kernel.puts(v243)
v245 = __foreign_send(v242, "send")
Kernel.puts(v245)
v247 = __foreign_send(v242, "test")
Kernel.puts(v247)
v249 = __foreign_send(v242, "open")
Kernel.puts(v249)
v251 = __foreign_send(v242, "display")
Kernel.puts(v251)
v253 = __foreign_send(v242, "format")
Kernel.puts(v253)
v255 = __foreign_send(v242, "select")
Kernel.puts(v255)
v257 = __foreign_send(v242, "hash")
Kernel.puts(v257)
